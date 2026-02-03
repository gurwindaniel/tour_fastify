async function userRoutes(fastify, options) {
    fastify.get('/users', async (request, reply) => {
        return reply.view('users.ejs',{page:'users'});
    });
}

module.exports = userRoutes;