import * as ReadLine from "node:readline/promises"
import * as FileSystem from "node:fs/promises"
import * as Procces from "node:process"

const FindNode = async (file) => { return (await FileSystem.readdir(".", { recursive: true })).some((element) => element == file ) }

const Console = ReadLine.createInterface({ input: process.stdin, output: process.stdout })

Console.close();