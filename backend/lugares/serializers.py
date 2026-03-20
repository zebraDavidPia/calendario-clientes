from rest_framework import serializers

from .models import Lugar


class LugarSerializer(serializers.ModelSerializer):
    disponible = serializers.SerializerMethodField()

    class Meta:
        model = Lugar
        fields = '__all__'

    def get_disponible(self, obj):
        request = self.context.get('request')
        fecha = request.query_params.get('fecha') if request else None
        if fecha:
            return obj.esta_disponible(fecha)
        return None
