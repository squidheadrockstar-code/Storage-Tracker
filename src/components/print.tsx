import * as Print from 'expo-print'

type box = {
    name: string
    code: string
}

async function createHTML(box: box) {
    return await `
    <!DOCTYPE html>
    <html>
        <head>
        <meta charset="utf-8" />
        <style>
            @page {
                size: letter;
                margin: 0.75in;    
            }
            body {
                font-family: Poppins, Helvetica, Arial, sans-serif;    
            }
        </style>
        </head>
        <body>
        <h1 style="text-align: center;">${box.name}</h1>
        <p style="text-align: center;">Box Code: ${box.code}</p>
        <div style="text-align: center; margin-top: 40px;">
            <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(box.code)}"
                style="width: 6.5in; height: 6.5in;"
                alt="Box QR Code"
            />
        </div>
        <p style="text-align: center;">Devin's Storage Tracker</p>
        </body>
    </html>
    `
}

export async function printBox(box: box) {
    const html = await createHTML(box);

    await Print.printAsync({
        html: html
    });
}