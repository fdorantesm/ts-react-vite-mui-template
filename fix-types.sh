#!/bin/bash

# Script para agregar tipos básicos a múltiples archivos

echo "Agregando tipos básicos a archivos de navegación..."

# Función para agregar tipos básicos a archivos de navegación
add_basic_nav_types() {
    local file="$1"
    if [[ -f "$file" && ! $(grep -q "interface.*Props" "$file") ]]; then
        echo "Agregando tipos a $file"
        
        # Crear backup
        cp "$file" "$file.bak"
        
        # Agregar interfaces básicas al inicio después de los imports
        sed -i '' '/^import/a\
\
// Basic types for navigation components\
interface NavData {\
  title: string;\
  path: string;\
  icon?: any;\
  children?: NavData[];\
  [key: string]: any;\
}\
\
interface SlotProps {\
  [key: string]: any;\
}\
' "$file"
        
        # Reemplazar parámetros sin tipos
        sed -i '' 's/{ data, /{ data, /g' "$file"
        sed -i '' 's/{ data,/{ data: NavData[],/g' "$file"
        sed -i '' 's/slotProps }/slotProps }: { data: NavData[], slotProps?: SlotProps }/g' "$file"
        
        echo "Tipos agregados a $file"
    fi
}

# Aplicar a archivos de navegación
find src/components/collections -name "nav-*.tsx" -o -name "*nav*.tsx" | while read file; do
    add_basic_nav_types "$file"
done

echo "Script completado"
