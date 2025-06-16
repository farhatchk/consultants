import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';
import * as puppeteer from 'puppeteer';
import { formattersMap } from './formatters';
import { configureHandlebars } from './hbs.config';

@Injectable()
export class PdfService {
  constructor() {
    configureHandlebars();
  }

  async generatePdf(type: string, rawData: any): Promise<Buffer> {
    const formatterFn = formattersMap[type];
    if (!formatterFn) {
      throw new NotFoundException(`No formatter found for type: ${type}`);
    }
    const templatePath = path.resolve(
      process.cwd(),
      'src/pdf/templates',
      `${type}.hbs`,
    );
    if (!fs.existsSync(templatePath)) {
      throw new NotFoundException(`Template not found: ${type}.hbs`);
    }

    const compiledTemplate = Handlebars.compile(
      fs.readFileSync(templatePath, 'utf8'),
    );

    const formattedData = formatterFn(rawData);
    const html = compiledTemplate(formattedData);

    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-accelerated-2d-canvas',
        '--disable-gpu',
        '--window-size=1920x1080',
      ],
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = Buffer.from(
      await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '20px',
          right: '20px',
          bottom: '20px',
          left: '20px',
        },
      }),
    );

    await browser.close();
    return pdfBuffer;
  }
}
