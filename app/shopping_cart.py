# Shopping cart monetary precision improvement
from decimal import Decimal
from app.rounding import RoundingMode, apply_rounding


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
        total = sum(
            Decimal(str(item["price"])) * Decimal(str(item["quantity"]))
            for item in self.items
        ) if self.items else Decimal("0")
        return apply_rounding(total, RoundingMode.HALF_UP, 2)

    def apply_discount(self, percentage):
        total = self.calculate_total()
        discount_amount = total * Decimal(str(percentage)) / Decimal("100")
        discounted_total = total - discount_amount
        return apply_rounding(discounted_total, RoundingMode.HALF_UP, 2)

    def checkout(self, discount=0):
        return {
            "items": self.items,
            "total": self.apply_discount(discount)
        }
