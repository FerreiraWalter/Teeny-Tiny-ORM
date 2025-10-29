import { z } from "zod";
import { ORM } from "../core/orm";


const orm = new ORM()
const userSchema = z.object({
  name: z.string(),
  age: z.number().min(0),
  cpf: z.string().nonempty()
})

orm.createTable("users")
console.log(orm.listTables())

const userData = {
  name: "Walter", 
  age: 23,
  cpf: "07299891514"
}

const userData2 = {
  name: "Junior", 
  age: 24,
  cpf: "33311199912"
}
const userDataChanged = {
  name: "Junior", 
  age: 24,
  cpf: "11111111111"
}

orm.insert("users", userSchema, userData)
orm.insert("users", userSchema, userData2)
//orm.deleteRow("users", "1")
orm.updateRow("users", "1", userDataChanged, userSchema)
console.log(orm.rows("users"))
console.log(orm.listTables())