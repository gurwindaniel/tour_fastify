async function loginroutes(fastify, options) {
    fastify.get('/', async (request, reply) => {
        return reply.view('login.ejs',{page:'login'});
    });
}   

module.exports = loginroutes;