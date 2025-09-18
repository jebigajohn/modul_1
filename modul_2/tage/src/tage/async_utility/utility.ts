// # In TS gibt es sogenannte "Utility Types", die uns helfen um bestehende Types zu modifizieren, ohne diese direkt zu verändern

// * Partial
// * Required
// * Read-only
// * Pick
// * Omit
// * Record

// ! Partial => wandelt alle Eigenschaften eines Types in optionale Eigenschaften um

type Person = {
  name: string
  age: number
  address?: string
}

const person1: Person = {
  name: "Joe",
  age: 20,
}

// ⤵️ Diese Zeile ist optional
// ? type PartialPerson = Partial<Person>

const person2: Partial<Person> = {
  name: "Alice",
}

// ! Required<T> Macht alle Eigenschaften eines Types zu Pflichtfeldern

type RequiredPerson = Required<Person>

const person3: RequiredPerson = {
  name: "Bob",
  age: 23,
  address: "Musterstraße",
}

// ! ReadOnly<T> Macht alle Eigenschaften eines Types unveränderlich

type Product = {
  id: number
  name: string
  desc: string
  price: number
}

type readOnlyProduct = Readonly<Product>

const product1: readOnlyProduct = {
  id: 1,
  name: "PC",
  desc: "Gaming PC",
  price: 5000,
}

// Eine Zuweisung "id " ist mehr möglich, weil es sich um eine Schreibgeschützte Eigenschaft handelt
// ❌ product1.id = 2

// ! Pick<T> erlaubt uns, nur bestimmte Eigenschaften eines Types auszusuchen oder zu extrahieren

type PickProduct = Pick<Product, "id" | "name">

const product2: PickProduct = {
  id: 3,
  name: "Laptop",
}

// ! Omit<T> ist genau das Gegenteil von Pick, es entfernt bestimmte Eigenschaften aus einem Type

type ProductWithOutDescAndPrice = Omit<Product, "desc" | "price">

const product3: ProductWithOutDescAndPrice = {
  id: 4,
  name: "Handy",
}

// ! Record<T> erstellt einen neuen Type, der ein Obj mit Schlüsseln vom Type K und Werten vom Type T beschreibt

type PermissionLevel = "admin" | "editor" | "viewer"

type Permission = Record<PermissionLevel, string[]>

const userPermissionObj: Permission = {
  admin: ["create", "delte", "update"],
  editor: ["update", "view"],
  viewer: ["view"],
}

type Profil = {
  gehalt: number
  urlaub: boolean
}

type PermissionWithAnotherType = Record<PermissionLevel, Profil>

const employee: PermissionWithAnotherType = {
  admin: {
    gehalt: 5000,
    urlaub: true,
  },
  editor: {
    gehalt: 1000,
    urlaub: false,
  },
  viewer: {
    gehalt: 0,
    urlaub: false,
  },
}
