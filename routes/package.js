async function packageRoutes(fastify, options) {
    fastify.get('/package', async (request, reply) => {
        return reply.view('package.ejs',{page:'package'});
    });     
}

module.exports = packageRoutes;