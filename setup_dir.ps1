# Run this from inside D:\703\frontend

$folders = @(
  "src/app/login",
  "src/app/register",
  "src/app/dashboard",
  "src/app/hy-veh",
  "src/components/common",
  "src/components/dashboard",
  "src/components/forms",
  "src/context",
  "src/lib/api",
  "src/lib/utils",
  "src/styles"
)

foreach ($folder in $folders) {
  New-Item -ItemType Directory -Path $folder -Force | Out-Null
  Write-Host "📁 Created: $folder"
}

# Create placeholder layout and root page files
New-Item -ItemType File -Path "src/app/layout.tsx" -Force | Out-Null
New-Item -ItemType File -Path "src/app/page.tsx" -Force | Out-Null

Write-Host "`n✅ Frontend structure scaffolded successfully!"
