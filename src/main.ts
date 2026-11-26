// Places two orders and prints them, so you can see the app at work. Run it with: npm start
// Your job: rename the names in this file too. Rename (F2) in the other files changes most of them for you.

import { Order, order_line } from "./orders.ts";
import { InMemoryOrderRepo } from "./OrderRepository.ts";

const Repo = new InMemoryOrderRepo();

const maya_order = new Order(1, { strName: "Maya", email: "maya@example.com" });
maya_order.AddLine(new order_line("Blueberry muffin", 4, 3.25));
Repo.Save(maya_order);

const jordan_order = new Order(2, { strName: "Jordan", email: "jordan@example.com" });
jordan_order.AddLine(new order_line("Sourdough loaf", 1, 6.5));
jordan_order.AddLine(new order_line("Cinnamon roll", 2, 3.75));
jordan_order.MarkPaid();
Repo.Save(jordan_order);

for (const id of [1, 2]) {
  const order = Repo.find_by_id(id);
  if (order) {
    const status = order.paid ? "paid" : "not paid";
    console.log(`Order ${order.id} for ${order.Customer.strName}: $${order.calculate_total().toFixed(2)}, ${status} (lines: ${order.LineCount})`);
  }
}
console.log(`Unpaid orders: ${Repo.get_unpaid().length}`);
