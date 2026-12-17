# Shopping cart monetary precision improvement
class ShoppingCart:
    def __init__(self):
        self.items = []

    def add_item(self, name, price, quantity=1):
        self.items.append({
            "name": name,
            "price": price,
            "quantity": quantity
        })

    def calculate_total(self):
        return sum(
            item["price"] * item["quantity"]
            for item in self.items
        )

    def apply_discount(self, percentage):
        total = self.calculate_total()
        return total - (total * percentage / 100)

    def checkout(self, discount=0):
        return {
            "items": self.items,
            "total": self.apply_discount(discount)
        }
