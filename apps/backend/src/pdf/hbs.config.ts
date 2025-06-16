import * as Handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';

export function configureHandlebars() {
  // Example helper: format a date
  Handlebars.registerHelper('formatDate', function (date: string | Date) {
    return new Date(date).toLocaleDateString();
  });

  // Example helper: uppercase
  Handlebars.registerHelper('uppercase', function (value: string) {
    return value.toUpperCase();
  });

  Handlebars.registerHelper('formatDate', (date: Date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date(date));
  });

  Handlebars.registerHelper('formatCurrency', (amount: number) => {
    if (amount === null || amount === undefined) return '0,00';
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  });

  Handlebars.registerHelper('multiply', (a: number, b: number) => {
    return (a || 0) * (b || 0);
  });

  Handlebars.registerHelper(
    'calculateTaxAmount',
    (price: number, qty: number, taxRate: number) => {
      const subtotal = (price || 0) * (qty || 0);
      return subtotal * ((taxRate || 0) / 100);
    },
  );

  Handlebars.registerHelper(
    'calculateTotalWithTax',
    (price: number, qty: number, taxRate: number) => {
      const subtotal = (price || 0) * (qty || 0);
      const tax = subtotal * ((taxRate || 0) / 100);
      return subtotal + tax;
    },
  );

  Handlebars.registerHelper('or', (a: any, b: any) => {
    return a || b;
  });

  Handlebars.registerHelper('eq', (a: any, b: any) => {
    return a === b;
  });

  Handlebars.registerHelper('checkType', (a: any, b: any, c: any) => {
    return a === b || a === c;
  });

  Handlebars.registerHelper(
    'formatCurrencyWithSign',
    function (amount, type, devise) {
      const sign = type === 'facture_avoire' ? '-' : '';

      const currencyMap: Record<string, string> = {
        EURO: 'EUR',
        TND: 'TND',
        USD: 'USD',
      };

      const currencyCode = currencyMap[devise] ?? 'EUR';

      const formatted = new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currencyCode,
      }).format(Math.abs(amount ?? 0));

      return `${sign}${formatted}`;
    },
  );

  // Register partials if needed
  const partialsDir = path.join(__dirname, 'templates', 'partials');
  if (fs.existsSync(partialsDir)) {
    const files = fs.readdirSync(partialsDir);
    files.forEach((file) => {
      const name = path.basename(file, '.hbs');
      const content = fs.readFileSync(path.join(partialsDir, file), 'utf8');
      Handlebars.registerPartial(name, content);
    });
  }
}
