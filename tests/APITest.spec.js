import { test, expect } from '@playwright/test'

var userId;

test('GET req. call / Get Users', async ({ request }) => {
    console.log('GET req call: ');
    const response = await request.get('https://reqres.in/api/users?page=2');
    console.log(await response.json());
    await expect(response.status()).toBe(200);

})

test('POST req. call / Create User ', async ({ request }) => {
    console.log('POST req call: ')
    const response = await request.post('https://reqres.in/api/users',
        {
            data:
            {
                "name": "Amitava",
                "job": "EY-SDET"
            },
            headers:
            {
                'Accept': 'application/json',
                'x-api-key': 'reqres-free-v1'
            }
        }
    );
    console.log(await response.json());
    await expect(response.status()).toBe(201)

    var res = await response.json();
    userId = await res.id;
    console.log('User Id:', userId);
})

test('PUT req. call / Update User', async ({ request }) => {
    console.log('PUT req call: ')
    const response = await request.put('https://reqres.in/api/users/' + userId,
        {
            data:
            {
                "name": "Amitava",
                "job": "EY-SDET-1"
            },
            headers:
            {
                'Accept': 'application/json',
                'x-api-key': 'reqres-free-v1'
            }
        }
    );
    console.log(await response.json());
    await expect(response.status()).toBe(200)
})

test('DELETE req. call / Delete User', async ({ request }) => {
    console.log('DELETE req call: ')
    const response = await request.delete('https://reqres.in/api/users/' + userId,
        {
            headers:
            {
                'Accept': 'application/json',
                'x-api-key': 'reqres-free-v1'
            }
        }
    )

    await expect(response.status()).toBe(204)
})