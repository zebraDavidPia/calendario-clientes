from datetime import datetime

from rest_framework import serializers

from .models import Reunion


class ReunionSerializer(serializers.ModelSerializer):
    cliente_nombre = serializers.CharField(source='cliente.nombre', read_only=True)
    cliente_apellidos = serializers.CharField(source='cliente.apellidos', read_only=True)
    lugar_nombre = serializers.CharField(source='lugar.nombre', read_only=True)

    class Meta:
        model = Reunion
        fields = '__all__'

    def validate(self, data):
        lugar = data.get('lugar')
        fecha = data.get('fecha')
        hora = data.get('hora')

        if lugar and hora:
            if not lugar.dentro_de_horario(hora):
                raise serializers.ValidationError({
                    'hora': f'La hora est\u00e1 fuera del horario del lugar '
                            f'({lugar.horario_apertura.strftime("%H:%M")} - '
                            f'{lugar.horario_cierre.strftime("%H:%M")}).'
                })

        if lugar and fecha:
            if not lugar.esta_disponible(fecha):
                raise serializers.ValidationError({
                    'lugar': f'{lugar.nombre} ya tiene una reuni\u00f3n el {fecha}.'
                })

        return data
