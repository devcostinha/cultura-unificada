# Script: criar-branch-avaliacao.ps1
# Faz commit de tudo no main e cria branch avaliacao para preview no Vercel

$ErrorActionPreference = "SilentlyContinue"
$proj = $PSScriptRoot

Write-Host "=== Cultura Unificada - Branch Avaliacao ===" -ForegroundColor Cyan

Set-Location $proj

# Remove lock file se existir
$lockFile = Join-Path $proj ".git\index.lock"
if (Test-Path $lockFile) {
    Remove-Item -Force $lockFile
    Write-Host "Lock removido." -ForegroundColor Yellow
}

$ErrorActionPreference = "Stop"

# Volta para main
git checkout main
if ($LASTEXITCODE -ne 0) { Write-Host "ERRO ao voltar para main" -ForegroundColor Red; Read-Host; exit 1 }

# Commit das mudancas pendentes no main
$status = git status --porcelain
if ($status) {
    git add -A
    if ($LASTEXITCODE -ne 0) { Write-Host "ERRO no git add" -ForegroundColor Red; Read-Host; exit 1 }
    git commit -m "feat: nova logo circular, limitador 6 posts/dia, flyers ordenados por data"
    if ($LASTEXITCODE -ne 0) { Write-Host "ERRO no git commit" -ForegroundColor Red; Read-Host; exit 1 }
    Write-Host "Commit feito no main." -ForegroundColor Green
} else {
    Write-Host "Nada para commitar no main." -ForegroundColor Green
}

# Push main
git push --set-upstream origin main
if ($LASTEXITCODE -ne 0) { Write-Host "ERRO no git push main" -ForegroundColor Red; Read-Host; exit 1 }
Write-Host "Main atualizado no GitHub." -ForegroundColor Green

# Cria ou reseta branch avaliacao a partir do main
$branchExiste = git branch --list avaliacao
if ($branchExiste) {
    git branch -D avaliacao
}
git checkout -b avaliacao
if ($LASTEXITCODE -ne 0) { Write-Host "ERRO ao criar branch avaliacao" -ForegroundColor Red; Read-Host; exit 1 }

# Push branch avaliacao
git push --set-upstream origin avaliacao --force
if ($LASTEXITCODE -ne 0) { Write-Host "ERRO no git push avaliacao" -ForegroundColor Red; Read-Host; exit 1 }

Write-Host ""
Write-Host "=== PRONTO! ===" -ForegroundColor Green
Write-Host "Branch 'avaliacao' enviada para o GitHub." -ForegroundColor Green
Write-Host "O Vercel vai gerar um link de preview automaticamente." -ForegroundColor Cyan
Write-Host "Acesse vercel.com para pegar a URL da branch avaliacao." -ForegroundColor Cyan
Write-Host ""

# Volta para main
git checkout main

Read-Host "Pressione Enter para fechar"
