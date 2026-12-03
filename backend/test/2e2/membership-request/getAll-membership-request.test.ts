import {beforeAll,afterAll,it ,expect} from "vitest"
import {server} from "../../../src/app.ts"

beforeAll(async ()=>{
    await server.ready()
})

afterAll(async ()=>{
    await server.close()
})

it("get all membership-request",async ()=>{
    const respose= await server.inject({
        method:"GET",
        url:"/admin/membership-request/all",
    })

    expect(respose.statusCode).toBe(200)
})