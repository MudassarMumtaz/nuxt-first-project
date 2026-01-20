export default defineNuxtPlugin((nuxtApp) => {
    // return {
    //     provide : {
    //         sayBye: (name:string): any|null => console.log(`Good By Mr ${name} Plugin..!`),
    //         sayGreet: (name:string): any|null => console.log(`Warm Welcome Mr ${name}..!`),
    //         ucFirst: (name:string): any|null => name.toUpperCase()
    //     }
    // };

    // Provide usually used to return fucntion
    nuxtApp.provide('sayBye', (name: string) => console.log(`Good By Mr ${name} Plugins..!`));
    nuxtApp.provide('sayGreet', (name: string) => console.log(`Warm Welcome Mr ${name} Plugins-02..!`));
    nuxtApp.provide('ucFirst', (name: string) => name.toUpperCase());

    // Custom directive: v-uppercase
    nuxtApp.vueApp.directive('uppercase', {
        mounted(el) {
            if (el.textContent) {
                el.textContent = el.textContent.toUpperCase();
            }
        },
        updated(el) {
            if (el.textContent) {
                el.textContent = el.textContent.toUpperCase();
            }
        }
    });
});