from django.db import models


class Lugar(models.Model):
    nombre = models.CharField(max_length=200)
    direccion = models.CharField(max_length=400)
    horario_apertura = models.TimeField()
    horario_cierre = models.TimeField()

    class Meta:
        ordering = ['nombre']
        verbose_name_plural = 'lugares'

    def __str__(self) -> str:
        return self.nombre

    def esta_disponible(self, fecha, hora=None) -> bool:
        """Comprueba si el lugar no tiene reuniones ese día."""
        from reuniones.models import Reunion
        return not Reunion.objects.filter(lugar=self, fecha=fecha).exists()

    def dentro_de_horario(self, hora) -> bool:
        """Comprueba si la hora está dentro del horario del lugar."""
        return self.horario_apertura <= hora <= self.horario_cierre
