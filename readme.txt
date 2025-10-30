clase 17
npm init –y
nppm i express

src
--controller
--routes
--service
index.js

agregamos a package.json >
{
    "scripts": {
        "start": "node ./src/index.js",
    }
}

y usamos 
node run start
para arrancar la aplicacion.

CLASE 18    

Para usar las apis de hatsapp necesitamos un metodo token y uno para recibir los mensajes de whatsapp

en whatsappController creamos:
´´´
VerifyToken = (req, res) => {
    res.send("hola verifyToken");
}
ReceivedMessage = (req, res) => {
    res.send("hola ReceivedMessage");
}
´´´