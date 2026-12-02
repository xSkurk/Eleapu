# Laskutus ja SumUp

Julkinen demo: ei oikeita maksuja, ei kirjautumissuojaa, ei oikeita asiakastietoja. SumUp Terminal (sisäänrakennettu tulostin) ei ole sama kuin Solo. Cloud API -tuki on dokumentoitu Sololle; Terminalin suora ohjaus pitää varmistaa SumUpilta. Vaihtoehto on maksun tekeminen Terminalilla ja tapahtuman varmistus suojatulla Transactions API -palvelulla. Ei API-avaimia selaimeen eikä GitHubiin. Virtuaalista Soloa voi käyttää erilliseen sandbox-testiin.

Viralliset lähteet: https://developer.sumup.com/terminal-payments/cloud-api/ ; https://developer.sumup.com/api/ ; https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/arvonlisaveroprosentit/ .

Tuotantoon tarvitaan suojattu palvelin, tietokanta, yksilölliset tapahtumatunnukset, maksun summan ja valuutan tarkistus, atomiset tilamuutokset, hyvitykset sekä laskujen muuttumaton säilytys. Testilaskua ei saa käyttää oikeana laskuna.

## Ennen tallennusta läpäistyt testit
- PASS JS syntax
- PASS Unique IDs
- PASS DOM references
- PASS Ten admin modules
- PASS No live payment calls
- PASS 25.5% VAT
- PASS 13.5% VAT
- PASS 10% VAT
- PASS 0% VAT
- PASS mixed rates
- PASS rounding
- PASS fractional qty
- PASS comma
- PASS reference
- PASS empty
- PASS negative
- PASS zero quantity
- PASS invalid VAT
- PASS invalid price
- PASS too many
- PASS missing seller
- PASS invalid date
- PASS due before issue
- PASS missing VAT ID
- PASS zero VAT reason
- PASS draft
- PASS draft not payable
- PASS issue
- PASS issued immutable
- PASS unique number
- PASS pending unpaid
- PASS duplicate pending
- PASS void pending
- PASS manual pending
- PASS declined unpaid
- PASS cancelled unpaid
- PASS success paid
- PASS paid cannot charge
- PASS duplicate result
- PASS paid cannot void
- PASS missing payment code
- PASS manual paid
- PASS duplicate code
- PASS future date
- PASS void unpaid
- PASS paid totals

Staattiset ja erilliset mallilogiikan testit; ei selain-, laite- tai SumUp-verkkotestiä.

## Read-only transaction verifier
`sumup-verify.mjs` provides a server-side transaction lookup and matching helper, no charge endpoint. It is not deployed or connected to the public frontend. A matched result is not sufficient to settle an invoice without a protected backend, duplicate-transaction constraint and refund checks. No actual SumUp requests made; fetch and timeout are mocked.
- PASS correct match
- PASS GET only and correct scope
- PASS amount mismatch
- PASS currency mismatch
- PASS merchant_code mismatch
- PASS transaction_code mismatch
- PASS id mismatch
- PASS timestamp mismatch
- PASS tip_amount mismatch
- PASS refunded_amount mismatch
- PASS PENDING not paid
- PASS FAILED not paid
- PASS REFUNDED not paid
- PASS 404
- PASS 401 denied
- PASS zero amount rejected
