from rest_framework import viewsets

from .models import Reunion
from .serializers import ReunionSerializer


class ReunionViewSet(viewsets.ModelViewSet):
    serializer_class = ReunionSerializer

    def get_queryset(self):
        queryset = Reunion.objects.select_related('cliente', 'lugar').all()
        cliente_ids = self.request.query_params.get('cliente_ids')
        if cliente_ids:
            ids = [int(id) for id in cliente_ids.split(',') if id.isdigit()]
            queryset = queryset.filter(cliente_id__in=ids)
        return queryset
