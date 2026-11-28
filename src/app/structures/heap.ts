export class MaxHeap<T> {
 private data:T[]=[];
 constructor(private priority:(value:T)=>number){}
 get size(){return this.data.length;}
 push(value:T){this.data.push(value);let i=this.data.length-1;while(i>0){const p=Math.floor((i-1)/2);if(this.priority(this.data[p])>=this.priority(this.data[i]))break;[this.data[p],this.data[i]]=[this.data[i],this.data[p]];i=p;}}
 pop():T|undefined{if(!this.size)return undefined;const top=this.data[0];const last=this.data.pop()!;if(this.size){this.data[0]=last;let i=0;while(true){let best=i;for(const j of [2*i+1,2*i+2])if(j<this.size&&this.priority(this.data[j])>this.priority(this.data[best]))best=j;if(best===i)break;[this.data[i],this.data[best]]=[this.data[best],this.data[i]];i=best;}}return top;}
}
