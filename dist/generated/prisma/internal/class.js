import * as runtime from "@prisma/client/runtime/client";
const config = {
    "previewFeatures": [],
    "clientVersion": "7.10.1",
    "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
    "activeProvider": "sqlite",
    "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"sqlite\"\n}\n\nmodel Transaction {\n  id           Int      @id @default(autoincrement())\n  type         String\n  amountSatang BigInt\n  description  String\n  category     String?\n  date         DateTime @default(now())\n  createdAt    DateTime @default(now())\n  updatedAt    DateTime @updatedAt\n\n  @@index([date])\n  @@index([type, date])\n}\n",
    "runtimeDataModel": {
        "models": {},
        "enums": {},
        "types": {}
    },
    "parameterizationSchema": {
        "strings": [],
        "graph": ""
    }
};
config.runtimeDataModel = JSON.parse("{\"models\":{\"Transaction\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"type\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"amountSatang\",\"kind\":\"scalar\",\"type\":\"BigInt\"},{\"name\":\"description\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"category\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"date\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}");
config.parameterizationSchema = {
    strings: JSON.parse("[\"where\",\"Transaction.findUnique\",\"Transaction.findUniqueOrThrow\",\"orderBy\",\"cursor\",\"Transaction.findFirst\",\"Transaction.findFirstOrThrow\",\"Transaction.findMany\",\"data\",\"Transaction.createOne\",\"Transaction.createMany\",\"Transaction.createManyAndReturn\",\"Transaction.updateOne\",\"Transaction.updateMany\",\"Transaction.updateManyAndReturn\",\"create\",\"update\",\"Transaction.upsertOne\",\"Transaction.deleteOne\",\"Transaction.deleteMany\",\"having\",\"_count\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Transaction.groupBy\",\"Transaction.aggregate\",\"AND\",\"OR\",\"NOT\",\"id\",\"type\",\"amountSatang\",\"description\",\"category\",\"date\",\"createdAt\",\"updatedAt\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"set\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
    graph: "PAsQCxwAACwAMB0AAAQAEB4AACwAMB8CAAAAASABAC4AISEEAC8AISIBAC4AISMBADAAISRAADEAISVAADEAISZAADEAIQEAAAABACABAAAAAQAgCxwAACwAMB0AAAQAEB4AACwAMB8CAC0AISABAC4AISEEAC8AISIBAC4AISMBADAAISRAADEAISVAADEAISZAADEAIQEjAAAyACADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAIHwIAAAABIAEAAAABIQQAAAABIgEAAAABIwEAAAABJEAAAAABJUAAAAABJkAAAAABAQgAAAkAIAgfAgAAAAEgAQAAAAEhBAAAAAEiAQAAAAEjAQAAAAEkQAAAAAElQAAAAAEmQAAAAAEBCAAACwAwAQgAAAsAMAgfAgA8ACEgAQA4ACEhBAA5ACEiAQA4ACEjAQA6ACEkQAA7ACElQAA7ACEmQAA7ACECAAAAAQAgCAAADgAgCB8CADwAISABADgAISEEADkAISIBADgAISMBADoAISRAADsAISVAADsAISZAADsAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBhUAADMAIBYAADQAIBcAADcAIBgAADYAIBkAADUAICMAADIAIAscAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhBAAdACEiAQAcACEjAQAeACEkQAAfACElQAAfACEmQAAfACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAscAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhBAAdACEiAQAcACEjAQAeACEkQAAfACElQAAfACEmQAAfACENFQAAIQAgFgAAJwAgFwAAIQAgGAAAIQAgGQAAIQAgJwIAAAABKAIAAAAEKQIAAAAEKgIAAAABKwIAAAABLAIAAAABLQIAAAABLgIAKwAhDhUAACEAIBgAACoAIBkAACoAICcBAAAAASgBAAAABCkBAAAABCoBAAAAASsBAAAAASwBAAAAAS0BAAAAAS4BACkAIS8BAAAAATABAAAAATEBAAAAAQ0VAAAhACAWAAAnACAXAAAoACAYAAAoACAZAAAoACAnBAAAAAEoBAAAAAQpBAAAAAQqBAAAAAErBAAAAAEsBAAAAAEtBAAAAAEuBAAmACEOFQAAJAAgGAAAJQAgGQAAJQAgJwEAAAABKAEAAAAFKQEAAAAFKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAIwAhLwEAAAABMAEAAAABMQEAAAABCxUAACEAIBgAACIAIBkAACIAICdAAAAAAShAAAAABClAAAAABCpAAAAAAStAAAAAASxAAAAAAS1AAAAAAS5AACAAIQsVAAAhACAYAAAiACAZAAAiACAnQAAAAAEoQAAAAAQpQAAAAAQqQAAAAAErQAAAAAEsQAAAAAEtQAAAAAEuQAAgACEIJwIAAAABKAIAAAAEKQIAAAAEKgIAAAABKwIAAAABLAIAAAABLQIAAAABLgIAIQAhCCdAAAAAAShAAAAABClAAAAABCpAAAAAAStAAAAAASxAAAAAAS1AAAAAAS5AACIAIQ4VAAAkACAYAAAlACAZAAAlACAnAQAAAAEoAQAAAAUpAQAAAAUqAQAAAAErAQAAAAEsAQAAAAEtAQAAAAEuAQAjACEvAQAAAAEwAQAAAAExAQAAAAEIJwIAAAABKAIAAAAFKQIAAAAFKgIAAAABKwIAAAABLAIAAAABLQIAAAABLgIAJAAhCycBAAAAASgBAAAABSkBAAAABSoBAAAAASsBAAAAASwBAAAAAS0BAAAAAS4BACUAIS8BAAAAATABAAAAATEBAAAAAQ0VAAAhACAWAAAnACAXAAAoACAYAAAoACAZAAAoACAnBAAAAAEoBAAAAAQpBAAAAAQqBAAAAAErBAAAAAEsBAAAAAEtBAAAAAEuBAAmACEIJwgAAAABKAgAAAAEKQgAAAAEKggAAAABKwgAAAABLAgAAAABLQgAAAABLggAJwAhCCcEAAAAASgEAAAABCkEAAAABCoEAAAAASsEAAAAASwEAAAAAS0EAAAAAS4EACgAIQ4VAAAhACAYAAAqACAZAAAqACAnAQAAAAEoAQAAAAQpAQAAAAQqAQAAAAErAQAAAAEsAQAAAAEtAQAAAAEuAQApACEvAQAAAAEwAQAAAAExAQAAAAELJwEAAAABKAEAAAAEKQEAAAAEKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAKgAhLwEAAAABMAEAAAABMQEAAAABDRUAACEAIBYAACcAIBcAACEAIBgAACEAIBkAACEAICcCAAAAASgCAAAABCkCAAAABCoCAAAAASsCAAAAASwCAAAAAS0CAAAAAS4CACsAIQscAAAsADAdAAAEABAeAAAsADAfAgAtACEgAQAuACEhBAAvACEiAQAuACEjAQAwACEkQAAxACElQAAxACEmQAAxACEIJwIAAAABKAIAAAAEKQIAAAAEKgIAAAABKwIAAAABLAIAAAABLQIAAAABLgIAIQAhCycBAAAAASgBAAAABCkBAAAABCoBAAAAASsBAAAAASwBAAAAAS0BAAAAAS4BACoAIS8BAAAAATABAAAAATEBAAAAAQgnBAAAAAEoBAAAAAQpBAAAAAQqBAAAAAErBAAAAAEsBAAAAAEtBAAAAAEuBAAoACELJwEAAAABKAEAAAAFKQEAAAAFKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAJQAhLwEAAAABMAEAAAABMQEAAAABCCdAAAAAAShAAAAABClAAAAABCpAAAAAAStAAAAAASxAAAAAAS1AAAAAAS5AACIAIQAAAAAAAAEyAQAAAAEFMgQAAAABMwQAAAABNAQAAAABNQQAAAABNgQAAAABATIBAAAAAQEyQAAAAAEFMgIAAAABMwIAAAABNAIAAAABNQIAAAABNgIAAAABAAAAAAUVAAYWAAcXAAgYAAkZAAoAAAAAAAUVAAYWAAcXAAgYAAkZAAoBAgECAwEFBgEGBwEHCAEJCgEKDAILDQMMDwENEQIOEgQREwESFAETFQIaGAUbGQs"
};
async function decodeBase64AsWasm(wasmBase64) {
    const { Buffer } = await import('node:buffer');
    const wasmArray = Buffer.from(wasmBase64, 'base64');
    return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
    getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.mjs"),
    getQueryCompilerWasmModule: async () => {
        const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.wasm-base64.mjs");
        return await decodeBase64AsWasm(wasm);
    },
    importName: "./query_compiler_fast_bg.js"
};
export function getPrismaClientClass() {
    return runtime.getPrismaClient(config);
}
//# sourceMappingURL=class.js.map