const fastify=require('fastify')({ logger: true });
const port=3000 || process.env.port
const fastifyView=require('@fastify/view')
const path=require('path')
const fastifyStatic=require('@fastify/static')
const fastifyCookie=require('@fastify/cookie')
const fastifyJwt=require('@fastify/jwt')
const bcrypt=require('bcryptjs')




fastify.register(fastifyView,{
    engine:{
        ejs:require('ejs')
    },
    root:path.join(__dirname,'views')
})

fastify.register(fastifyStatic, {
    root:path.join(__dirname,'public'),
    prefix:'/public/'
})

fastify.register(require('./routes/login'))
fastify.register(require('./routes/package'))
fastify.register(require('./routes/users'))

fastify.listen({port:port},(err,address)=>{
    if(err){
        fastify.log.error(err)
        process.exit(1)
    }
    fastify.log.info(`server listening on ${address}`)
})

