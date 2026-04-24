exports.CartPage = 
class CartPage{

    constructor(page){
        this.page = page
        this.no_Of_Products = "//tbody[@id='tbodyid']//tr//td[2]"
    }

    async checkProdctInCart(productTitleName){
         console.log('Product verifyed successfully');
        const productInCart = await this.page.$$(this.no_Of_Products);
        for(let productTitle of productInCart){
            console.log(await productTitle.textContent());
            //if(await productTitleName === await productTitle.textContent()){
            if(await productTitleName === await productTitle.textContent()){
                return true;
                break;
            }
        }
    }
}

/*
The strict equality operator is generally recommended in JavaScript development 
as it leads to more predictable and less error-prone code by avoiding implicit type conversions.
*/