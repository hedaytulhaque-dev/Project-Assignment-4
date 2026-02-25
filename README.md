1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

a. getElementById
Eta ekta specific element ke tar unique ID diye khuje ber kore. Ekta ID shudhu ekbar use hoy, tai eta always single element return kore.

b. getElementsByClassName
Eta same class name thaka shob element ke khuje ber kore. Eta ekta collection return kore, mane multiple element thakte pare.

c. querySelector
Eta CSS selector use kore element khuje. Eta first matching element return kore.

d. querySelectorAll
Eta CSS selector use kore shob matching element return kore. Eta ekta collection return kore.



2. How to create and insert a new element into the DOM?

Prothome document.createElement() diye notun element banate hoy. Tarpor element er moddhe content ba attribute set kora hoy. Finally append(), appendChild(), ba similar method diye DOM e add kora hoy.



3. What is Event Bubbling?

Event Bubbling mane holo event niche theke upore jawa. Jodi kono child element e event hoy, event ta parent → grandparent → document porjonto propagate kore.



4. What is Event Delegation & Why Useful?

Event Delegation mane parent element e event listener set kora, child e na.

Useful karon:
a. Less event listener lage.
b. Performance better hoy.
c. Dynamic element handle kora easy hoy.



5. Difference between preventDefault() & stopPropagation()?

a. preventDefault()
Browser er default behavior bondho kore.

b. stopPropagation()
Event er bubbling / propagation bondho kore.