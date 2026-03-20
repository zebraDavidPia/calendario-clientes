from django.db import models


class Cliente(models.Model):
    nombre = models.CharField(max_length=100)
    apellidos = models.CharField(max_length=200)
    cuenta = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    pagado = models.BooleanField(default=False)

    class Meta:
        ordering = ['apellidos', 'nombre']

    def __str__(self) -> str:
        return f'{self.nombre} {self.apellidos}'
