
# Register your models here.
from django.contrib import admin
from .models import Item

@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = ("name", "quantity", "cost_price", "selling_price", "created_at")

