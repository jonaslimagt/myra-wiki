$source = Resolve-Path "C:\Users\jonas\Documents\Obsidian\Jonas Vault\Myra"
$dest   = Get-Location

robocopy $source $dest /MIR `
  /XD Notas Campanhas `
  "Literatura\Harpia, Marujo, Kobold e Golem\Livro 1\Capítulos" `
  .obsidian .trash .git
