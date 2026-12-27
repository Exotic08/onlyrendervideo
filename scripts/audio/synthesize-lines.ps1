param(
    [Parameter(Mandatory = $true)][string]$ScriptFile,
    [Parameter(Mandatory = $true)][string]$OutputDirectory,
    [Parameter(Mandatory = $true)][int]$Rate
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$story = Get-Content -LiteralPath $ScriptFile -Raw -Encoding UTF8 | ConvertFrom-Json
New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$synthesizer = [System.Speech.Synthesis.SpeechSynthesizer]::new()
try {
    $synthesizer.SelectVoice('Microsoft An')
    $synthesizer.Rate = $Rate
    $synthesizer.Volume = 96
    foreach ($scene in $story.scenes) {
        $lineNumber = 0
        foreach ($line in $scene.lines) {
            $lineNumber++
            $spoken = [regex]::Replace([string]$line, '11A1', 'Mười một A một')
            $fileName = '{0}-L{1}.wav' -f $scene.id, $lineNumber
            $outputFile = Join-Path $OutputDirectory $fileName
            $synthesizer.SetOutputToWaveFile($outputFile)
            $synthesizer.Speak($spoken)
            $synthesizer.SetOutputToNull()
        }
    }
}
finally {
    $synthesizer.Dispose()
}
