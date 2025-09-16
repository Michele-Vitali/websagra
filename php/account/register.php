<?php

    session_start();
    header('Access-Control-Allow-Origin: *');
    require __DIR__ . '/../db/connection.php';

    $response = [
        'success' => false,
        'message' => "Registration unsuccesfull",
    ];

    $email = $_POST['email'] ?? null;
    $pwd = $_POST['password'] ?? null;
    $username = $_POST['username'] ?? null;

    if($email && $pwd && $username){

        $hash_pwd = password_hash($pwd, PASSWORD_DEFAULT);
        try{

            $stmt = $conn->prepare("INSERT INTO Users (email, password_hash, username) VALUES (:email, :password_hash, :username)");
            $stmt->execute([':email' => $email, ':password_hash' => $hash_pwd, ':username' => $username]);

            $response['success'] = true;
            $response['message'] = 'Registration was successfull!';

        } catch(PDOException $e){
            if($e->getCode() == 23000){
                $response['message'] = "Email already in use!";
            } else{
                $response['message'] = "Error: " . $e->getMessage();
            }
        }
    }

    header('Content-type: apllication/json');
    echo json_encode($response);

?>