let fs = require('fs')
function createFileTransaction() {
    fs.writeFile('transactions.txt','', (err) => {
        if (err) console.log('failed creating transactions.txt'+err.message)
        else console.log('transactions.txt created successfully')})
    for (let i=1; i<=100; i++)
        fs.appendFile('transactions.txt', `\n transactionID: ${i}, amount: ${i}*100`, (err) => {
            if (err) console.log('failed appending transaction '+i+err.message)})
}
createFileTransaction()
function createReadWriteStream() {
    let stream = fs.createReadStream('transactions.txt',{highWaterMark:64});
    let nbChunks=0
    let nbBytes=0
    console.log('Reading transaction file...')
    stream.on('data', (chunk) => {
        nbChunks++
        nbBytes += chunk.length
        console.log(`Chunk ${nbChunks} received: ${chunk.toString()} `)
    });
    stream.on('end', () => {
        console.log(`File reading completed\n. Total chunks: ${nbChunks}\n Total bytes processed: ${nbBytes}`);
    });
    const writable = fs.createWriteStream('transactions_backup.txt');
    stream.pipe(writable);
}
createReadWriteStream()