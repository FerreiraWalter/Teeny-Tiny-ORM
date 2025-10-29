import z from "zod";

type Table = Map<string, Map<string, any>>;



export class ORM {
  private tables: Table = new Map();

  createTable(tableName: string) {
    if (this.tables.has(tableName)) {
      console.log(`Table "${tableName}" already exists`)
      return
    }

    this.tables.set(`${tableName}`, new Map());
  }

  insert(tableName: string, schema: z.ZodObject, data: any) {
    const table = this.tables.get(tableName)
    if (!table) {
      console.log(`Table "${tableName}" not found!`)
      return
    }
    const parsed = schema.parse(data);
    const id = (table.size).toString()

    table.set(id, parsed)
  }

  deleteRow(tableName: string, id: string) {
    const table = this.tables.get(tableName)
    if (!table) {
      console.log(`Table "${tableName}" not found!`)
      return
    }

    if (!table.has(id)) {
      console.log(`Row with id "${id}" not found!`);
      return;
    }

    table.delete(id)
  }

  updateRow(tableName: string, id: string, data: any, schema: z.ZodObject) {
    const table = this.tables.get(tableName)
    if (!table) {
      console.log(`Table "${tableName}" not found!`)
      return
    }

    if (!table.has(id)) {
      console.log(`Row with id "${id}" not found!`);
      return;
    }
    const parsed = schema.parse(data)
    table.set(id, parsed)
  }


  listTables(): Table {
    return this.tables
  }

  rows(tableName: string) {
    const table = this.tables.get(tableName)
    if (!table) {
      console.log(`Table "${tableName}" not found!`)
      return
    }

    return table
  }

}