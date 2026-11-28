import { Trie } from '../src/app/structures/trie';
import { MaxHeap } from '../src/app/structures/heap';
import { Stack } from '../src/app/structures/stack';
import { LinkedList } from '../src/app/structures/linked-list';
import { Graph } from '../src/app/structures/graph';
function equal<T>(actual:T,expected:T,label:string){if(JSON.stringify(actual)!==JSON.stringify(expected))throw new Error(label+': '+JSON.stringify(actual)+' != '+JSON.stringify(expected));console.log('OK: '+label);}
const trie=new Trie();trie.insert('Código',1);trie.insert('Codificación',2);trie.insert('Árbol',3);equal([...trie.search('cód')],[1,2],'Trie: prefijo y acentos');equal([...trie.search('ar')],[3],'Trie: otro prefijo');equal([...trie.search('z')],[],'Trie: sin coincidencias');
const heap=new MaxHeap<number>(x=>x);[3,7,1,9,7,2].forEach(x=>heap.push(x));const output:number[]=[];while(heap.size)output.push(heap.pop()!);equal(output,[9,7,7,3,2,1],'Heap: prioridad descendente');equal(heap.pop(),undefined,'Heap vacío');
const stack=new Stack<number>();stack.push(1);stack.push(2);equal(stack.pop(),2,'Pila LIFO');equal(stack.peek(),1,'Pila: cima');stack.clear();equal(stack.size,0,'Pila vacía');
const list=new LinkedList<number>();[1,2,3].forEach(x=>list.append(x));equal(list.remove(x=>x===2),true,'Lista: eliminar centro');equal(list.toArray(),[1,3],'Lista: recorrido');list.remove(x=>x===3);list.remove(x=>x===1);list.append(4);equal(list.toArray(),[4],'Lista: extremos y reinserción');equal(list.remove(x=>x===7),false,'Lista: ausente');
const graph=new Graph<number>();graph.connect(1,2);graph.connect(1,3);graph.connect(1,2);graph.addVertex(4);equal(graph.neighbors(1),[2,3],'Grafo: adyacencia sin duplicados');equal(graph.neighbors(2),[1],'Grafo no dirigido');equal(graph.neighbors(4),[],'Grafo: aislado');console.log('Todas las pruebas de estructuras pasaron.');
