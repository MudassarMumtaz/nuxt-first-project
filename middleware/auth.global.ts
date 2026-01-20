export default defineNuxtRouteMiddleware((to, from) => {

    // console.log('middle-ware', to, from);
    const isLoggedIn = false;

    if(isLoggedIn) {
        // redirect to dashboard
        return navigateTo(to.fullPath);
    } else {
        // redirect back to login
        // if(to.fullPath !== '/my-profile') {
        //     return navigateTo('/my-profile');
        // }
    }

    /** EXAMPLE CODE **/
    // isAuthenticated() is an example method verifying if a user is authenticated
    // if (isAuthenticated() === false) {
    //     return navigateTo('/login')
    // }
});