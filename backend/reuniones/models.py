from django.db import models

from clientes.models import Cliente
from lugares.models import Lugar


class Reunion(models.Model):
    fecha = models.DateField()
    hora = models.TimeField()
    lugar = models.ForeignKey(
        Lugar,
        on_delete=models.CASCADE,
        related_name='reuniones',
    )
    descripcion = models.TextField(blank=True, default='')
    cliente = models.ForeignKey(
        Cliente,
        on_delete=models.CASCADE,
        related_name='reuniones',
    )

    class Meta:
        ordering = ['fecha', 'hora']
        verbose_name_plural = 'reuniones'

    def __str__(self) -> str:
        return f'{self.fecha} {self.hora} - {self.cliente}'
