from django.db import models

class Item(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(default="Uncategorized", max_length=100,)
    quantity = models.IntegerField(default=0)
    cost_price = models.DecimalField(default=0.0, max_digits=10, decimal_places=2)
    selling_price = models.DecimalField(default=0.0, max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
