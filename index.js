// ES module syntax
import { get_encoding } from "tiktoken";

// common js syntax
//const get_encoding = require('tiktoken');

// maps token id to token
// ex: 904 -> "hello"
const encoding = get_encoding('cl100k_base'); // cl100k_base means this dictionary has 100k mappings
const tokened  = encoding.encode('this is thakur mahendar singh!! first example try on tiktokens to analyze the tokens');

console.log(tokened);
