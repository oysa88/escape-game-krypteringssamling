function toSifre (tall: number) {
    if (tall < 10) {
        return "0" + tall
    }
    return "" + tall
}
function losTelefonoppgave () {
    telefonOppgaveLost = true
    telefonSignalAktivt = true
    pins.servoWritePin(telefonServoPinne, servoApen)
    seierssignaler.push(true)
}
function stoppNedtelling (tekst: string, feilet: boolean) {
    avslutterRunde = true
    nedtelling = false
    telefonSignalAktivt = false
    seierssignalAktivt = false
    seierssignaler = []
    tekstTilVisning = tekst
    music.stopAllSounds()
    if (feilet) {
        neoPixelRing.showColor(neopixel.colors(NeoPixelColors.Red))
        music.play(music.tonePlayable(349, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(330, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(311, music.beat(BeatFraction.Half)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(294, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
        if (steg == -1) {
            for (let index = 0; index < 4; index++) {
                neoPixelKlipping.showColor(neopixel.colors(NeoPixelColors.Red))
                basic.pause(500)
                neoPixelKlipping.clear()
                neoPixelKlipping.show()
                basic.pause(500)
            }
            neoPixelKlipping.showColor(neopixel.colors(NeoPixelColors.Red))
        }
    } else {
        neoPixelRing.showColor(neopixel.colors(NeoPixelColors.Green))
        music.play(music.builtInPlayableMelody(Melodies.PowerUp), music.PlaybackMode.UntilDone)
    }
    avslutterRunde = false
}
input.onButtonPressed(Button.A, function () {
    startNedtelling()
})
function erKlokketekst (tekst: string) {
    return tekst.length == 5 && tekst.charAt(2) == ":"
}
function feiletKlipping () {
    steg = -1
    stoppNedtelling("DATA SENDT", true)
}
function tegnNedtellingsring () {
    for (let indeks = 0; indeks <= antallNeoPixels - 1; indeks++) {
        styrke = Math.idiv(indeks * 256, antallNeoPixels)
        neoPixelRing.setPixelColor(antallNeoPixels - 1 - indeks, neopixel.rgb(styrke, styrke, 0))
    }
    neoPixelRing.show()
}
input.onButtonPressed(Button.B, function () {
    pins.servoWritePin(telefonServoPinne, servoLukket)
    pins.servoWritePin(rfidServoPinne, servoLukket)
})
radio.onReceivedString(function (melding) {
    if (melding == "START") {
        startNedtelling()
    }
})
function startNedtelling () {
    if (nedtelling || avslutterRunde) {
        return
    }
    steg = 0
    flyttetKoffert = false
    nummer = ""
    pulser = 0
    telefonOppgaveLost = false
    rfidOppgaveLost = false
    telefonSignalAktivt = false
    seierssignalAktivt = false
    seierssignaler = []
    telefonnummer = ""
    forrigeNiva = pins.digitalReadPin(telefonPuls)
    forrigeKnappNiva = pins.digitalReadPin(telefonReset)
    pins.servoWritePin(rfidServoPinne, servoLukket)
    pins.servoWritePin(telefonServoPinne, servoLukket)
    neoPixelKlipping.clear()
    neoPixelKlipping.show()
    tegnNedtellingsring()
    startvinkel = input.rotation(Rotation.Pitch)
    startrull = input.rotation(Rotation.Roll)
    sistVistSekund = -1
    sluttTid = input.runningTime() + varighetSekunder * 1000
    nedtelling = true
}
function spillSeierssignal (telefon: boolean) {
    seierssignalAktivt = true
    music.stopAllSounds()
    seiertoner = [
    523,
    659,
    784,
    1047
    ]
    for (let tone of seiertoner) {
        if (!(seierssignalAktivt)) {
            return
        }
        neoPixelRing.showColor(neopixel.colors(NeoPixelColors.Green))
        music.play(music.tonePlayable(tone, 250), music.PlaybackMode.InBackground)
        basic.pause(250)
        if (!(seierssignalAktivt)) {
            return
        }
        neoPixelRing.clear()
        neoPixelRing.show()
        basic.pause(250)
    }
    if (seierssignalAktivt) {
        tegnNedtellingsring()
        seierssignalAktivt = false
        if (telefon) {
            nummer = ""
            pulser = 0
            telefonSignalAktivt = false
        }
    }
}
let siffer = 0
let sistePulsTid = 0
let na = 0
let knappNiva = 0
let niva = 0
let klipp2Niva = 0
let klipp1Niva = 0
let klipp3Niva = 0
let topplinje = ""
let tomSkjerm = false
let sistTegnetNummer = ""
let telefonnummerForkortet = false
let sistTegnetTekst = ""
let hovedtekstEndret = false
let hovedtekst = ""
let sekunder = 0
let minutter = 0
let sekunderIgjen = 0
let tidIgjenMs = 0
let endringRoll = 0
let endringPitch = 0
let seiertoner: number[] = []
let sluttTid = 0
let startrull = 0
let startvinkel = 0
let forrigeKnappNiva = 0
let forrigeNiva = 0
let telefonnummer = ""
let rfidOppgaveLost = false
let pulser = 0
let nummer = ""
let flyttetKoffert = false
let styrke = 0
let steg = 0
let seierssignalAktivt = false
let nedtelling = false
let avslutterRunde = false
let seierssignaler: boolean[] = []
let telefonSignalAktivt = false
let telefonOppgaveLost = false
let neoPixelKlipping: neopixel.Strip = null
let neoPixelRing: neopixel.Strip = null
let tekstTilVisning = ""
let sistVistSekund = 0
let antallNeoPixels = 0
let varighetTimer = 0
let varighetSekunder = 0
let telefonReset = 0
let telefonPuls = 0
let telefonServoPinne = 0
let rfidServoPinne = 0
let servoLukket = 0
let servoApen = 0
let godkjentRFID = "DESARMERT"
// Bytt til nummeret elevene skal finne. Behold anførselstegnene.
let riktigTelefonnummer = "019"
servoApen = 180
servoLukket = 0
// Bytt disse pinnevalgene hvis den fysiske koblingen endres.
rfidServoPinne = AnalogPin.P1
telefonServoPinne = AnalogPin.P2
telefonPuls = DigitalPin.P3
telefonReset = DigitalPin.P6
let klipp1Pinne = DigitalPin.P4
let klipp2Pinne = DigitalPin.P8
let klipp3Pinne = DigitalPin.P10
let varighetMinutter = 90
varighetSekunder = varighetTimer * 3600 + varighetMinutter * 60
antallNeoPixels = 16
sistVistSekund = -1
tekstTilVisning = "KLAR"
led.enable(false)
pins.setPull(telefonPuls, PinPullMode.PullDown)
pins.setPull(telefonReset, PinPullMode.PullDown)
pins.setPull(klipp1Pinne, PinPullMode.PullDown)
pins.setPull(klipp2Pinne, PinPullMode.PullDown)
pins.setPull(klipp3Pinne, PinPullMode.PullDown)
neoPixelRing = neopixel.create(DigitalPin.P12, antallNeoPixels, NeoPixelMode.RGB)
neoPixelKlipping = neopixel.create(DigitalPin.P9, 3, NeoPixelMode.RGB)
neoPixelRing.clear()
neoPixelRing.show()
neoPixelKlipping.clear()
neoPixelKlipping.show()
pins.servoWritePin(rfidServoPinne, servoLukket)
pins.servoWritePin(telefonServoPinne, servoLukket)
radio.setGroup(23)
kitronik_VIEW128x64.controlDisplayOnOff(kitronik_VIEW128x64.onOff(true))
RFID_RC522.Init()
basic.forever(function () {
    if (nedtelling && !(flyttetKoffert) && !(seierssignalAktivt)) {
        endringPitch = Math.abs(input.rotation(Rotation.Pitch) - startvinkel)
        endringRoll = Math.abs(input.rotation(Rotation.Roll) - startrull)
        endringRoll = Math.min(endringRoll, 360 - endringRoll)
        if (endringPitch > 10 || endringRoll > 10) {
            flyttetKoffert = true
            music.setVolume(255)
            music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
            if (nedtelling && !(seierssignalAktivt)) {
                music.play(music.createSoundExpression(WaveShape.Noise, 500, 3106, 255, 255, 2000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
            }
        }
    }
    basic.pause(50)
})
basic.forever(function () {
    if (nedtelling) {
        tidIgjenMs = sluttTid - input.runningTime()
        if (tidIgjenMs <= 0) {
            stoppNedtelling("DATA SENDT", true)
        } else {
            sekunderIgjen = Math.idiv(tidIgjenMs + 999, 1000)
            if (sekunderIgjen != sistVistSekund) {
                sistVistSekund = sekunderIgjen
                minutter = Math.idiv(sekunderIgjen, 60)
                sekunder = sekunderIgjen % 60
                tekstTilVisning = "" + toSifre(minutter) + ":" + toSifre(sekunder)
            }
        }
    }
    basic.pause(10)
})
// All tegning på OLED skjer i denne løkka.
basic.forever(function () {
    hovedtekst = tekstTilVisning
    if (!(telefonOppgaveLost)) {
        telefonnummer = nummer
    } else if (telefonSignalAktivt) {
        telefonnummer = riktigTelefonnummer
    } else {
        telefonnummer = ""
    }
    hovedtekstEndret = hovedtekst != sistTegnetTekst
    telefonnummerForkortet = telefonnummer.length < sistTegnetNummer.length
    tomSkjerm = telefonnummerForkortet || hovedtekstEndret && !(erKlokketekst(hovedtekst) && erKlokketekst(sistTegnetTekst))
    if (tomSkjerm) {
        kitronik_VIEW128x64.clear()
    }
    if (hovedtekstEndret || tomSkjerm) {
        if (erKlokketekst(hovedtekst)) {
            kitronik_VIEW128x64.setFontSize(kitronik_VIEW128x64.FontSelection.Giant)
            kitronik_VIEW128x64.show(hovedtekst, 1, kitronik_VIEW128x64.ShowAlign.Centre)
        } else {
            kitronik_VIEW128x64.setFontSize(kitronik_VIEW128x64.FontSelection.Big)
            kitronik_VIEW128x64.show(hovedtekst, 2, kitronik_VIEW128x64.ShowAlign.Centre)
        }
        sistTegnetTekst = hovedtekst
    }
    if (telefonnummer.length > 0 && (tomSkjerm || telefonnummer != sistTegnetNummer)) {
        topplinje = ("Nummer: " + telefonnummer).substr(0, 25)
        kitronik_VIEW128x64.setFontSize(kitronik_VIEW128x64.FontSelection.Normal)
        kitronik_VIEW128x64.show(topplinje, 1, kitronik_VIEW128x64.ShowAlign.Left)
    }
    sistTegnetNummer = telefonnummer
    basic.pause(10)
})
basic.forever(function () {
    if (nedtelling && telefonOppgaveLost && !(rfidOppgaveLost)) {
        let rfidData = RFID_RC522.read().trim()
if (nedtelling && telefonOppgaveLost && !(rfidOppgaveLost) && rfidData == godkjentRFID) {
            rfidOppgaveLost = true
            pins.servoWritePin(rfidServoPinne, servoApen)
            seierssignaler.push(false)
        }
    }
    basic.pause(100)
})
basic.forever(function () {
    if (nedtelling && rfidOppgaveLost) {
        klipp3Niva = pins.digitalReadPin(klipp3Pinne)
        klipp1Niva = pins.digitalReadPin(klipp1Pinne)
        klipp2Niva = pins.digitalReadPin(klipp2Pinne)
        if (steg == 0) {
            if (klipp3Niva == 0 || klipp2Niva == 0) {
                feiletKlipping()
            } else if (klipp1Niva == 0) {
                steg = 1
                neoPixelKlipping.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
                neoPixelKlipping.show()
            }
        } else if (steg == 1) {
            if (klipp3Niva == 0) {
                feiletKlipping()
            } else if (klipp2Niva == 0) {
                steg = 2
                neoPixelKlipping.setPixelColor(1, neopixel.colors(NeoPixelColors.Green))
                neoPixelKlipping.show()
            }
        } else if (steg == 2 && klipp3Niva == 0) {
            steg = 3
            neoPixelKlipping.setPixelColor(2, neopixel.colors(NeoPixelColors.Green))
            neoPixelKlipping.show()
            stoppNedtelling("STOPPET", false)
        }
    }
    basic.pause(50)
})
// Telefonskive på P3. Den hvite knappen på P6 tømmer nummeret.
control.inBackground(function () {
    forrigeNiva = pins.digitalReadPin(telefonPuls)
    forrigeKnappNiva = pins.digitalReadPin(telefonReset)
    serial.writeValue("P6 ved oppstart", forrigeKnappNiva)
    while (true) {
        niva = pins.digitalReadPin(telefonPuls)
        knappNiva = pins.digitalReadPin(telefonReset)
        na = input.runningTime()
        // Tøm nummeret én gang når den hvite knappen trykkes inn.
        if (forrigeKnappNiva == 0 && knappNiva == 1) {
            nummer = ""
            pulser = 0
            serial.writeLine("Nummer tomt etter knappetrykk")
        } else if (nedtelling && !(telefonOppgaveLost)) {
            // Ignorer nye stigende flanker innen 15 ms etter en puls.
            if (forrigeNiva == 0 && niva == 1 && (pulser == 0 || na - sistePulsTid >= 15)) {
                pulser += 1
                sistePulsTid = na
            }
            if (pulser > 0 && na - sistePulsTid >= 500) {
                if (pulser <= 10) {
                    siffer = 10 - pulser
                    nummer = "" + nummer + siffer
                    serial.writeLine("Nummer: " + nummer)
                    if (nedtelling && !(telefonOppgaveLost) && nummer == riktigTelefonnummer) {
                        losTelefonoppgave()
                    }
                } else {
                    serial.writeValue("Avvist pulstall", pulser)
                }
                pulser = 0
            }
        }
        forrigeNiva = niva
        forrigeKnappNiva = knappNiva
        basic.pause(2)
    }
})
control.inBackground(function () {
    while (true) {
        if (nedtelling) {
            if (seierssignaler.length > 0) {
                spillSeierssignal(seierssignaler.shift())
            } else {
                neoPixelRing.rotate(-1)
                neoPixelRing.show()
            }
        }
        basic.pause(1000 / antallNeoPixels)
    }
})
