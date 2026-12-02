---
title: "Creating Types from Types"
description: "An overview of the ways in which you can create more types from existing types."
upstream: "https://github.com/microsoft/TypeScript-website/blob/v2/packages/documentation/copy/en/handbook-v2/Type Manipulation/_Creating Types from Types.md"
---

# Creating Types from Types

TypeScript's type system is very powerful because it allows expressing types _in terms of other types_.

The simplest form of this idea is generics. Additionally, we have a wide variety of _type operators_ available to use.
It's also possible to express types in terms of _values_ that we already have.

By combining various type operators, we can express complex operations and values in a succinct, maintainable way.
In this section we'll cover ways to express a new type in terms of an existing type or value.

- [Generics](/en/docs/handbook/2/generics) - Types which take parameters
- [Keyof Type Operator](/en/docs/handbook/2/keyof-types) - Using the `keyof` operator to create new types
- [Typeof Type Operator](/en/docs/handbook/2/typeof-types) - Using the `typeof` operator to create new types
- [Indexed Access Types](/en/docs/handbook/2/indexed-access-types) - Using `Type['a']` syntax to access a subset of a type
- [Conditional Types](/en/docs/handbook/2/conditional-types) - Types which act like if statements in the type system
- [Mapped Types](/en/docs/handbook/2/mapped-types) - Creating types by mapping each property in an existing type
- [Template Literal Types](/en/docs/handbook/2/template-literal-types) - Mapped types which change properties via template literal strings
