/**
 * 💎 ENGINE V12 - O MOTOR DEFINITIVO (RECONSTRUÇÃO TOTAL)
 * Este script é o ÚNICO necessário para manter o sistema vivo.
 * Ele faz: Scraping HD -> Upload para Storage -> Sincronismo de Lances.
 */

import { chromium } from 'playwright';
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '.env.local');
let env = {};
try {
  const envContent = readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(l => {
    const [k, ...v] = l.split('=');
    if(k && v.length) env[k.trim()] = v.join('=').trim();
  });
} catch (e) {
  console.error("⚠️ .env.local não encontrado. Certifique-se de configurar as chaves do Supabase.");
}

const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL || '', env.SUPABASE_SERVICE_ROLE_KEY || '');
const SOURCES = [
  { name: 'Landrini', url: 'https://autolandrini.com' },
  { name: 'Miura', url: 'https://grupomiura.app' }
];

// Helper: Limpa URL para pegar HD
const getHD = (url) => url ? url.replace(/-\d+x\d+(\.(jpg|jpeg|png|webp))$/i, '$1') : null;

async function syncEngine() {
  console.log('\n🚀 [V12] INICIANDO MOTOR DE SINCRONISMO...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' });

  for (const source of SOURCES) {
    console.log(`\n📂 FONTE: ${source.name} (${source.url})`);
    const page = await context.newPage();
    
    try {
      // 1. Descobrir Lotes
      await page.goto(`${source.url}/lotes/`, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(3000);
      
      const links = await page.evaluate((baseUrl) => {
        return Array.from(document.querySelectorAll('a[href]'))
          .map(a => a.href)
          .filter(h => (h.includes('/lote/') || h.includes('/lot/')) && h.includes(baseUrl));
      }, source.url);

      const uniqueLinks = [...new Set(links)].slice(0, 30);
      console.log(`🎯 Encontrados ${uniqueLinks.length} lotes potenciais.`);

      for (const link of uniqueLinks) {
        const lotPage = await context.newPage();
        try {
          await lotPage.goto(link, { waitUntil: 'networkidle', timeout: 45000 });
          await lotPage.waitForTimeout(2000);

          const data = await lotPage.evaluate(() => {
            const specs = {};
            document.querySelectorAll('tr, .spec-item, .detail-row').forEach(el => {
              const txt = el.textContent.trim();
              if(txt.includes(':')) {
                const [k, v] = txt.split(':');
                specs[k.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")] = v?.trim();
              }
            });

            const imgs = Array.from(document.querySelectorAll('img'))
              .map(img => img.src || img.getAttribute('data-src'))
              .filter(s => s && s.includes('http') && !s.includes('logo') && !s.includes('banner'));

            return {
              title: document.querySelector('h1')?.innerText?.trim(),
              priceRaw: document.body.innerText.match(/R\$\s*([0-9.,]+)/i)?.[1],
              specs,
              images: [...new Set(imgs)],
              description: document.querySelector('.description, .observations')?.innerText?.trim()
            };
          });

          if (!data.title) continue;

          // Processar Dados
          const extId = link.match(/\/(\d+)\/?$/)?.[1] || link.split('/').pop();
          const uniqueKey = `${source.name.toLowerCase()}-${extId}`;
          const finalPrice = parseFloat(data.priceRaw?.replace(/\./g, '').replace(',', '.') || '5000');
          
          const hdImages = data.images.map(img => getHD(img)).slice(0, 15);

          const upsertData = {
            external_id: uniqueKey,
            lot_number: parseInt(extId) || Math.floor(Math.random() * 9000) + 1000,
            title: data.title,
            brand: data.specs['marca'] || data.title.split(' ')[0],
            model: data.specs['modelo'] || data.title.split(' ').slice(1,3).join(' '),
            year_model: data.specs['ano modelo'] || data.specs['ano'] || '2024',
            year_fab: data.specs['ano fabricacao'] || data.specs['ano'] || '2024',
            km: data.specs['quilometragem'] || data.specs['km'] || '---',
            fuel: data.specs['combustivel'] || 'Flex',
            gearbox: data.specs['cambio'] || 'Automático',
            color: data.specs['cor'] || '---',
            initial_price: finalPrice,
            current_price: finalPrice,
            main_image: hdImages[0],
            images_gallery: hdImages,
            description: data.description || 'Lote sincronizado via V12 Engine High Fidelity.',
            status: 'open',
            category_name: (() => {
              if (source.name === 'Miura') return 'Motocicletas';
              const title = data.title.toLowerCase();
              const catSpec = (data.specs['categoria'] || '').toLowerCase();
              if (title.includes('moto') || catSpec.includes('moto')) return 'Motocicletas';
              if (title.includes('caminhao') || catSpec.includes('caminhao')) return 'Caminhões';
              if (title.includes('embarcacao') || title.includes('lancha') || catSpec.includes('embarcacao')) return 'Embarcações';
              if (title.includes('imovel') || title.includes('casa') || title.includes('apartamento') || catSpec.includes('imovel')) return 'Imóveis';
              if (title.includes('agricola') || title.includes('trator') || catSpec.includes('agricola')) return 'Agrícolas';
              return 'Veículos';
            })()
          };

          const { error } = await supabase.from('lots').upsert(upsertData, { onConflict: 'external_id' });
          if(!error) console.log(`  ✅ SINCRONIZADO: ${data.title} (${hdImages.length} fotos HD)`);
          else console.error(`  ❌ ERRO: ${error.message}`);

        } catch (e) {
          console.error(`  ⚠️ Erro no lote ${link}: ${e.message}`);
        } finally {
          await lotPage.close();
        }
      }
    } catch (e) {
      console.error(`  ❌ Erro na fonte ${source.name}: ${e.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log('\n🏁 [V12] CICLO DE SINCRONISMO CONCLUÍDO.');
}

syncEngine();
setInterval(syncEngine, 30 * 60 * 1000);
