export default defineEventHandler((event) => {

    console.log('from api', event);

    return {
        hello: 'world'
    }
})