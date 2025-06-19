# Prototype Pollution

---

## JavaScript prototypes.

[About JavaScript prototypes](https://portswigger.net/web-security/prototype-pollution/javascript-prototypes-and-inheritance)

Every object in JavaScript is linked to another object know as its prototype.Objects automatically inherit all of the properties of their assigned prototype.

In JavaScript, all the objects have a chain to the top level `Object.prototype`.

![alt text](image-1.png)

Here an object user1 is created with some property.

The `Object.prototype` has built in properties like `__proto__`.

The `__proto__` accesor is used to point the prototype of the object user1 which is `Object.prototype` and a new property `isAdmin:true` is added.

![alt text](image.png)

Now all the objects inheriting from the Object.prototype gets the property `isAdmin:true`

While creating the user2 with no properties is added it inherits `isAdmin:true` from the `Object.prototype`.

So the attacker can add properties to Object.prototype which can lead to XSS attack.

---

So therefore, Prototype pollution is a JavaScript vulnerability that enables an attacker to add arbitrary properties to global object prototypes, which may then be inherited by user-defined objects.

The prototype pollution can also be done using deep merge tool named lodash.merge.

![alt text](image-3.png)

- Reads the URL query string
- Splits it into key-value pairs
- Used set() to allow nested properties (e.g., **proto**.isAdmin=true)
- Stores the result into the query object using the merge().

The `getQueryParams` function parses the query string in the URL and returns a object.

![alt text](image-5.png)

The `unsafeMerge` merges all properties from source into target.

![alt text](image-4.png)

A plain object named `config` was mad and the `unsafeMerge` is used to for `config` to get the query parameter inside it.

![alt text](image-6.png)

The above code will load a script if `transport_url` is loaded in the URL

Because unsafeMerge does not filter out dangerous keys like `_proto_`, an attacker can craft a query string like ?**proto**[transport_url]=data:,alert(1) to inject and execute malicious scripts.

![alt text](image-7.png)

---

The resolving techniques for Prototype pollution:

**Avoid allowing users to define keys like `__proto__`, `constructor`, or `prototype`.**

**Use Object.create(null) which doesnt inherit from the `Object.prototype`**

![alt text](image-9.png)

![alt text](image-8.png)

---
