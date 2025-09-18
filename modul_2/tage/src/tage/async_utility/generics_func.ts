function reverseAndPrintString(myArr: string[] | number[]): void {
  const reversedArr = myArr.reverse()
  reversedArr.forEach((element: string | number) => console.log(element))
}

reverseAndPrintString(["Andre", "John", "Riya", "Rebecca"])
// reverseAndPrintString([22, 44, 100, 200])

// reverseAndPrintString([false, true, true, false])

// ! Generics
// ? die Funktion braucht die Spitzen Klammern - T und steht für jeden beliebigen DatenTyp
// ? "T" muss überall innerhalb der Function statt konkreten Types wie string oder number etc. verwendet werden
// ? dieses <T> ist eine Konvention bzw eine Abmachung für generische Types. Wenn es um mehrere Types geht, dafür gibt es U, V, Weiter
function reverseAndPrintStringWithGenerics<T>(array: T[]): void {
  const reverseArr = array.reverse()
  reverseArr.forEach((el: T) => console.log(el))
}

reverseAndPrintStringWithGenerics<string>(["Andre", "John", "Riya", "Rebecca"])
reverseAndPrintStringWithGenerics<number>([22, 44, 100, 200])
reverseAndPrintStringWithGenerics<boolean>([true, false, true, false])
