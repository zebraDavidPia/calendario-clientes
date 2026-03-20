from django.contrib import admin

from .models import Reunion


@admin.register(Reunion)
class ReunionAdmin(admin.ModelAdmin):
    list_display = ('fecha', 'hora', 'lugar', 'cliente')
    list_filter = ('fecha', 'cliente')
    search_fields = ('lugar', 'descripcion')
