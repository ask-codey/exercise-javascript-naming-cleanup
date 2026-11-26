// Where the bakery keeps its orders while the app runs.
// Your job: rename the names in this file to the bakery's naming standard (see README.md).

import type { Order } from "./orders.ts";

export interface IOrderRepository {
  Save(order: Order): void;
  find_by_id(id: number): Order | undefined;
  get_unpaid(): Order[];
}

export class InMemoryOrderRepo implements IOrderRepository {
  m_orders = new Map<number, Order>();

  Save(order: Order): void {
    this.m_orders.set(order.id, order);
  }

  find_by_id(id: number): Order | undefined {
    return this.m_orders.get(id);
  }

  get_unpaid(): Order[] {
    return [...this.m_orders.values()].filter((order) => !order.paid);
  }
}
