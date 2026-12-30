@echo off
rem Starts the API:   run.cmd
rem Runs the tests:   run.cmd test
rem
rem Java on Windows garbles Arabic folder names passed on the command line, so
rem "mvnw spring-boot:run" fails in this folder. We use relative paths instead.
setlocal
cd /d "%~dp0"
set MAVEN_BASEDIR=.

rem The project needs JDK 25. Use the one in %USERPROFILE%\.jdk when it is there.
for /d %%D in ("%USERPROFILE%\.jdk\jdk-25*") do set "JAVA_HOME=%%~D"

if not "%~1"=="" (
  call .\mvnw.cmd %*
  exit /b
)
call .\mvnw.cmd -q -DskipTests package || exit /b 1
"%JAVA_HOME%\bin\java" -jar target\taskflow-0.0.1-SNAPSHOT.jar
