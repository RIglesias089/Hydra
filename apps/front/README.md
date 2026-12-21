Implemento para preparafr el entorno lo siguiente:

desde front:

```shell
cd apps
npm create vite@latest front -- --template react-ts
cd front
npm install
```

esto con el fin de crear la plantilla oficial que podemnos tener ocn typescript y react. Para las dependencias, utilizo:

```shell
npm install axios react-router-dom
```

Este nos permitira tener el cliente HTTP, enrutamiento para navegar entre catlogo, detalle y vias y como ultimo disenios UI con bootstrap

ahora ara poder aceptar peticiones desde el front para el back preparamos lo siguiente:

```shell
npmn install cors
```
esto para 