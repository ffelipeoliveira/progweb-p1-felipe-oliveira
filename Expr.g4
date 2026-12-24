grammar Expr;

//parser
prog : expr EOF ;

expr
    : '(' expr ')'                        # Parenteses
    | 'pow' '(' expr ',' expr ')'         # Potencia
    | op=('+' | '-') expr                 # Unario
    | expr op=('*' | '/' | '%') expr      # MultDivMod
    | expr op=('+' | '-') expr            # AddSub
    | NUMERO                              # Numero
    ;

//lexer
NUMERO : [0-9]+ ('.' [0-9]+)? ;
WS : [ \t\r\n]+ -> skip ;