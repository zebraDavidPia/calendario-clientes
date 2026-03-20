from django.contrib import admin

from .models import Cliente


@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ('nombre', 'apellidos', 'cuenta', 'pagado')
    list_filter = ('pagado',)
    search_fields = ('nombre', 'apellidos')
