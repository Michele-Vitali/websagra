<?php

    $env_file = __DIR__ . '/cred.env';

    if(!file_exists($env_file)){
        die("ERROR: File .env is missing!");
    }

    $env = parse_ini_file($env_file);
    
    if(!isset($env['DB_HOST'])){
        die("ERROR: DB credentials missing in .env file!");
    }

    try{

        $conn = new PDO("mysql:host={$env['DB_HOST']};dbname={$env['DB_NAME']}", $env['DB_USER'], $env['DB_PASS']);
        $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    } catch(PDOException $e){

        die("Connection failed! " . $e->getMessage());

    }

?>