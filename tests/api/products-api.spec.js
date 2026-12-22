const { test, expect } = require('@playwright/test')

test('TC_API_001 - Verify GET request', async ({ request }) => {

    const response = await request.get('https://dummyjson.com/products')
    expect(response.status()).toBe(200)
    const responseBody = await response.json()
    expect(responseBody.products).toBeDefined()
    expect(responseBody.products.length).toBeGreaterThan(0)

    console.log('Status Code: ', response.status())
    console.log('Total products: ', responseBody.products.length)
    console.log('First product: ', responseBody.products[0].title)
    console.log('First product price: ', responseBody.products[0].price)


})

test('TC_API_002 - Verify POST request', async ({ request }) => {

    const response = await request.post('https://dummyjson.com/products/add', {
        data: {
            title: 'Test Laptop',
            price: 1500
        }
    })

    expect(response.status()).toBe(201)
    const responseBody = await response.json()

    expect(responseBody.title).toBe('Test Laptop')
    expect(responseBody.price).toBe(1500)
    expect(responseBody.id).toBeDefined()

    console.log('Status Code: ', response.status())
    console.log('Product ID: ', responseBody.id)
    console.log('Product title: ', responseBody.title)
    console.log('Product price: ', responseBody.price)

})

test('TC_API_003 - Verify PUT request', async ({ request }) => {

    const response = await request.put('https://dummyjson.com/products/1', {
        data: {
            title: 'Updated name',
            price: 2000
        }
    })

    expect(response.status()).toBe(200)
    const responseBody = await response.json()

    expect(responseBody.id).toBe(1)
    expect(responseBody.title).toBe('Updated name')
    expect(responseBody.price).toBe(2000)

    console.log('Status Code:', response.status())
    console.log('Product ID:', responseBody.id)
    console.log('Updated Title:', responseBody.title)
    console.log('Updated Price:', responseBody.price)

})

test('TC_API_004 - Verify DELETE request', async ({ request }) => {

    const response = await request.delete('https://dummyjson.com/products/1')

    expect(response.status()).toBe(200)

    const responseBody = await response.json()

    expect(responseBody.id).toBe(1)
    expect(responseBody.isDeleted).toBe(true)
    expect(responseBody.deletedOn).toBeDefined()

    console.log('Status code: ', response.status())
    console.log('Product ID: ', responseBody.id)
    console.log('Product title: ', responseBody.title)
    console.log('Is Deleted: ', responseBody.isDeleted)
    console.log('Deleted on: ', responseBody.deletedOn)

})

test('TC_API_005 - Verify HTTP codes', async ({ request }) => {

    const getResponse = await request.get('https://dummyjson.com/products')
    expect(getResponse.status()).toBe(200)

    const postResponse = await request.post('https://dummyjson.com/products/add', {
        data: {
            title: 'Test data',
            price: 2000
        }
    })
    expect(postResponse.status()).toBe(201)

    const putResponse = await request.put('https://dummyjson.com/products/1', {
        data: {
            title: 'Test data updated',
            price: 2500
        }
    })
    expect(putResponse.status()).toBe(200)

    const deleteResponse = await request.delete('https://dummyjson.com/products/1')
    expect(deleteResponse.status()).toBe(200)

    console.log('Status code fo GET: ', getResponse.status())
    console.log('Status code of POST: ', postResponse.status())
    console.log('Status code of PUT: ', putResponse.status())
    console.log('Status code of DELETE: ', deleteResponse.status())

})

test('TC_API_006 - Verify response body', async ({ request }) => {

    const response = await request.get('https://dummyjson.com/products/1')
    expect(response.status()).toBe(200)

    const responseBody = await response.json()

    expect(responseBody.id).toBe(1)
    expect(responseBody.title).toBeTruthy()
    expect(responseBody.price).toBeGreaterThan(0)
    expect(responseBody.description).toBeTruthy()
    expect(responseBody.category).toBeTruthy()

    console.log('Status code is: ', response.status())
    console.log('Prouct ID is: ', responseBody.id)
    console.log('Product title is: ', responseBody.title)
    console.log('Product price is: ', responseBody.price)
    console.log('Product description is: ', responseBody.description)
    console.log('Product category is: ', responseBody.category)

})

test('TC_API_007 - Verify response headers', async ({ request }) => {

    const response = await request.get('https://dummyjson.com/products')
    expect(response.status()).toBe(200)

    const responseHeaders = response.headers()

    expect(responseHeaders['content-type']).toContain('application/json')

    console.log('Status code is: ', response.status())
    console.log('Content-type is: ', responseHeaders['content-type'])

})

test('TC_API_008 - Verify invalid API requests', async ({ request }) => {

    const response = await request.get('https://dummyjson.com/products/999999')
    expect(response.status()).toBe(404)

    const responseBody = await response.json()

    expect(responseBody.message).toBeTruthy()

    console.log('Status code is: ', response.status())
    console.log('Error message is: ', responseBody.message)

})

test('TC_API_009 - Verify API response time', async ({ request }) => {

    const startTime = Date.now()
    
    const response = await request.get('https://dummyjson.com/products')

    const endTime = Date.now()

    const responseTime = endTime - startTime

    expect(response.status()).toBe(200)
    expect(responseTime).toBeLessThan(2000)

    console.log('Status code is: ', response.status())
    console.log('Response time is: ', responseTime, 'ms')

})

test('TC_API_010 - Verify API and UI data consistency', async ({ request, page }) => {

    const response = await request.get('https://dummyjson.com/products/1')
    expect(response.status()).toBe(200)

    const apiData = await response.json()

    await page.setContent(`
        <h2>Product Details</h2>
        <p id="product-title"></p>
        <p id="product-price"></p>

        <script>
            fetch('https://dummyjson.com/products/1')
                .then(response => response.json())
                .then(product => {
                    document.getElementById('product-title').textContent = product.title;
                    document.getElementById('product-price').textContent = product.price;
                });
        </script>
    `)

    await expect(page.locator('#product-title')).not.toBeEmpty()
    await expect(page.locator('#product-price')).not.toBeEmpty()

    const uiTitle = await page.locator('#product-title').textContent()
    const uiPrice = await page.locator('#product-price').textContent()

    expect(uiTitle).toBe(apiData.title)
    expect(Number(uiPrice)).toBe(apiData.price)

    console.log('API product title is: ', apiData.title)
    console.log('UI product title is: ', uiTitle)
    console.log('API product price is: ', apiData.price)
    console.log('UI product price is: ', uiPrice)

})