export const normalize = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
class Node { children = new Map<string,Node>(); ids = new Set<number>(); }
export class Trie {
 private root=new Node();
 insert(word:string,id:number){let node=this.root; for(const char of normalize(word)){let next=node.children.get(char);if(!next){next=new Node();node.children.set(char,next);}node=next;node.ids.add(id);}}
 search(prefix:string):Set<number>{let node=this.root;for(const char of normalize(prefix)){const next=node.children.get(char);if(!next)return new Set();node=next;}return new Set(node.ids);}
}
