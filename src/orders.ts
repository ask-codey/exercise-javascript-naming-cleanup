// The bakery's orders: what a customer buys, one line per product, and the order's total with tax.
// Your job: rename the names in this file to the bakery's naming standard (see README.md).
// The code already works. Only the names change.

export const salesTaxRate = 0.08;

export type customer = {
  strName: string;
  email: string;
};

export class order_line {
  product: string;
  qty: number;
  unit_price: number;

  constructor(product: string, qty: number, unit_price: number) {
    this.product = product;
    this.qty = qty;
    this.unit_price = unit_price;
  }

  LineTotal(): number {
    return this.qty * this.unit_price;
  }
}

export class Order {
  id: number;
  Customer: customer;
  paid = false;
  _lines: order_line[] = [];

  constructor(id: number, Customer: customer) {
    this.id = id;
    this.Customer = Customer;
  }

  AddLine(line: order_line): void {
    this._lines.push(line);
  }

  get LineCount(): number {
    return this._lines.length;
  }

  calculate_total(): number {
    const subtotal = this._lines.reduce((sum, line) => sum + line.LineTotal(), 0);
    return Math.round(subtotal * (1 + salesTaxRate) * 100) / 100;
  }

  MarkPaid(): void {
    this.paid = true;
  }
}
