const RESPONSE_DATA = {
    "k": [
        "+cHkbz0x+ChgIHuJjVyH1rsNrw8PFsyxz3L79moapkE=.3921",
        "OlT9vOdgCFgydtlS3IqL+ikbGpdBT3WyYd0tgisC03A=.3921"
    ],
    "ok": true
};

export default function handler(req, res) {
    res.status(200).json(RESPONSE_DATA);
}
