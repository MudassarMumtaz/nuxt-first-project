import data from "./products.json";

// way todo in client side
// export default defineEventHandler(() => {
//     return {
//         data
//     };
// });

// way todo on sevre side
export default defineEventHandler(async () => {
    return new Promise<any>((resolve) => {
        setTimeout(() => {
            resolve({data});
        },2000);
    });
});