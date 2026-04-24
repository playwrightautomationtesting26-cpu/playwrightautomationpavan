import { test, locator, page } from '@playwright/test'
exports.HomePage =
    class HomePage {

        constructor(page) {
            this.page = page
            this.product_List = page.$$("//div[@id='tbodyid']/div/div/div/h4/a");
            this.add_to_cart = page.locator("//a[normalize-space()='Add to cart']");
            this.cart = page.locator("//a[normalize-space()='Cart']");

        }

        async addProductToCartProduct(productName) {
            const productList = await this.product_List;
            for (let product of productList) {
                console.log(await product.textContent());

                if (await productName == await product.textContent()) {
                    await product.click();
                    break;
                }
            }
            await this.page.on('dialog', async dialog => {
                if (await dialog.message().includes('Product added.'))
                    await dialog.accept();
            })
            await this.add_to_cart.click();
            console.log('Product added successfully');
        }

        async goToCartTab() {
            await this.cart.click();
        }
    }